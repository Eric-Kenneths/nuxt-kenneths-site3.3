import { useLocationPageStore } from '~/stores/location/locationPageStore'
import { filterOpeningHours } from '~/filters/locationHours'

const SITE_URL = 'https://kenneths.com'

/*
 * Shared by the location pages and the Academy page: loads one page's content, shapes it
 * for the shared components and writes the head tags and JSON-LD.
 *
 * An unknown route is a 404. Any other API failure is a 503, never an empty 200.
 */
export async function useLocationPage(routeName) {
    const store = useLocationPageStore()

    const { error } = await useAsyncData(`location-page-${routeName}`, async () => {
        await store.loadLocationPage(routeName)
        return true
    })

    const page = store.pages[routeName]

    if (error.value || !page) {
        const notFound = error.value?.statusCode === 404

        throw createError({
            statusCode: notFound ? 404 : 503,
            statusMessage: notFound ? 'Location not found' : 'Location unavailable',
            fatal: true
        })
    }

    // Reviews shown on the page AND published as Review structured data. One list feeds both,
    // so the markup always matches what visitors can see. Rows without text or a name are dropped.
    const reviews = (page.reviews ?? [])
        .filter(review => review.reviewComment?.trim() && review.reviewer?.trim())

    const locationData = {
        locationCode: page.locationCode,
        mapUrl: `https://www.google.com/maps/embed?pb=${encodeURIComponent(page.mapEmbedParams)}`,
        center: page.centerLabel,
        address: page.address,
        city: page.city,
        state: page.state,
        zipCode: page.zipCode,
        bookingText: page.bookingText,
        latitude: page.latitude,
        longitude: page.longitude,
        directionsUrl: page.directionsUrl
            || `https://maps.google.com/?q=${encodeURIComponent(`${page.address}, ${page.city}, ${page.state} ${page.zipCode}`)}`,
        bookingQuery: ''
    }

    const images = page.images.map(image => ({ url: image.imageUrl, alt: image.altText }))

    const faqs = page.faqs.map(faq => ({ faqQuestion: faq.question, faqAnswer: faq.answer }))

    return { page, reviews, locationData, images, faqs }
}

// streetAddress differs between the two page types, so the page passes it in.
export function useLocationPageSeo({ page, reviews, faqs, streetAddress }) {
    const { filterAbbreviateName } = useFilters()

    const url = `${SITE_URL}/locations/${page.routeName}`
    const shareImage = SITE_URL + page.shareImageUrl

    const salon = {
        "@type": "BeautySalon",
        "@id": url + "#beautysalon",
        "name": page.schemaName,
        "image": {
            "@type": "ImageObject",
            "url": SITE_URL + page.schemaImageUrl,
            "width": "645",
            "height": "430",
            "caption": page.schemaImageCaption
        },
        "logo": {
            "@type": "ImageObject",
            "url": SITE_URL + "/logo.webp",
            "width": "450",
            "height": "566"
        },
        "url": url,
        "description": page.schemaDescription,
        "telephone": "+16145385800",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": streetAddress,
            "addressLocality": page.city,
            "addressRegion": page.state,
            "postalCode": page.zipCode,
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": page.latitude,
            "longitude": page.longitude
        },
        "openingHours": filterOpeningHours(page.hours),
        "priceRange": "$$$",
        "currenciesAccepted": "USD",
        "paymentAccepted": "Cash, Credit Card",
        "parentOrganization": {
            "@type": "Organization",
            "@id": SITE_URL + "/#organization"
        }
    }

    if (page.googleProfileUrl) {
        salon.sameAs = [page.googleProfileUrl]
    }

    // Only publish review markup when the reviews (and the overall rating line) are actually on the page
    if (reviews.length) {
        salon.review = reviews.map(review => ({
            "@type": "Review",
            "author": {
                "@type": "Person",
                "name": filterAbbreviateName(review.reviewer)
            },
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": String(review.rating)
            },
            "reviewBody": review.reviewComment,
            "datePublished": review.reviewCreatedUtc?.slice(0, 10)
        }))

        if (page.rating?.rating && page.rating?.reviews) {
            salon.aggregateRating = {
                "@type": "AggregateRating",
                "ratingValue": page.rating.rating,
                "ratingCount": page.rating.reviews
            }
        }
    }

    const graph = [salon]

    if (faqs.length) {
        graph.push({
            "@type": "FAQPage",
            "@id": url + "#faq",
            "name": "Frequently Asked Questions",
            "mainEntity": faqs.map(faq => ({
                "@type": "Question",
                "name": faq.faqQuestion,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.faqAnswer
                }
            }))
        })
    }

    useHead({
        title: page.pageTitle,
        link: [
            { rel: 'canonical', href: url },
            { rel: 'preload', href: page.shareImageUrl, as: 'image' }
        ],
        meta: [
            { name: 'description', content: page.metaDescription },

            // Open Graph
            { property: 'og:type', content: 'website' },
            { property: 'og:title', content: page.pageTitle },
            { property: 'og:description', content: page.metaDescription },
            { property: 'og:url', content: url },
            { property: 'og:image', content: shareImage },
            { property: 'og:image:secure_url', content: shareImage },
            { property: 'og:image:type', content: 'image/webp' },
            { property: 'og:image:alt', content: page.shareImageAlt },
            { property: 'og:site_name', content: "Kenneth's Hair Salons And Day Spas" },
            { property: 'og:locale', content: 'en_US' },

            // Twitter
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:title', content: page.pageTitle },
            { name: 'twitter:description', content: page.metaDescription },
            { name: 'twitter:image', content: shareImage },
            { name: 'twitter:image:alt', content: page.shareImageAlt }
        ],
        script: [
            {
                type: 'application/ld+json',
                children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
            }
        ]
    })
}
