<template>
    <location-hero :heroData="heroData" />

    <location-map-address :locationData="locationData" />

    <location-image-grid :images="images" />

    <location-hours-services :hours="hours" :locationServices="page.services" />

    <!--spa bar-->
    <section v-if="page.services.spaBar">
        <div class="relative z-10 flex items-center h-full py-5 md:py-12 bg-primary-900 text-primary-100 w-full">
            <div class="px-5 md:px-10 text-center mx-auto">
                <p class=" k-section-title font-light uppercase">
                    Meet us at the Spa Bar
                </p>
                <p class="k-para-text md:w-[50%] mt-4 mx-auto">
                    Our new Spa Bar is open at the <span v-if="page.locationCode==='PL'">Polaris</span><span v-if="page.locationCode==='MR'">Hilliard</span> location! The Spa Bar combines luxury, community, and curated
                    wellness into a modern spa and social space. Visit us with your friends for a fun outing or stop by
                    solo for a self-care recharge.
                </p>
                <p>
                    <BookNowButton class="hover:text-primary-700 k-section-link underline underline-offset-4 transition rounded py-3 inline-block mt-2 font-bold" :query="'fl=' + page.locationCode">{{ locationData.bookingText }}</BookNowButton>
                </p>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mx-auto bg-primary-900 text-primary-100 px-8 pb-6">
            <div class="w-full bg-repeat bg-[url('/images/icons/gold-line.webp')] p-0.5">
                <!-- Inner wrapper (flex column to push button down) -->
                <div class="bg-primary-900 p-8 h-full flex flex-col">
                    <div class="k-para-text font-bold mb-3">
                        Socialize While Being Pampered
                    </div>
                    <div class="k-para-text">
                        Gone are traditional locker rooms and isolated waiting areas. The open-concept design feels more
                        like an upscale lounge—complete with ultra-comfy massage loungers, modern decor, and a sleek
                        glass wall that views into the salon.
                    </div>
                </div>
            </div>
            <div class="w-full bg-repeat bg-[url('/images/icons/gold-line.webp')] p-0.5">
                <!-- Inner wrapper (flex column to push button down) -->
                <div class="bg-primary-900 p-8 h-full flex flex-col">
                    <div class="k-para-text font-bold mb-3">
                        Spa Treatments that Fit into Your Lunch Break
                    </div>
                    <div class="k-para-text">
                        You don't have to spend all day at the spa to feel pampered! The Spa Bar features 45-minute
                        appointments so you can get in, glow up, and go about your day.
                    </div>
                </div>
            </div>
            <div class="w-full bg-repeat bg-[url('/images/icons/gold-line.webp')] p-0.5">
                <!-- Inner wrapper (flex column to push button down) -->
                <div class="bg-primary-900 p-8 h-full flex flex-col">
                    <div class="k-para-text font-bold mb-3">
                        Zero-Proof Beverage Bar
                    </div>
                    <div class="k-para-text">
                        Because true beauty starts from within, The Spa Bar is stocked with collagen-boosting elixirs,
                        adaptogen blends, and probiotic drinks. It's a wellness-forward alternative to the traditional
                        champagne toast.
                    </div>
                </div>
            </div>
        </div>
    </section>

    <testimonial-section :reviews="reviews" :rating="page.rating?.rating"
        :review-count="page.rating?.reviews" :review-url="page.rating?.gmbUrl" />

    <location-team :employees="employees" :technicianTypes="technicianTypes" :title="page.teamTitle" />

    <locations-carousel class="pl-5" heading="OTHER LOCATIONS" />

    <quiz-section />

    <faq-section :faq-data="faqs" />

    <questions-help />

    <location-stack-section :stackText="page.stackText"
        :stackUrl="page.stackUrl" :imageUrl="page.stackImageUrl"
        :stackPages="locationStackPages" />

    <book-section />

</template>

<script setup>
import { filterDisplayHours } from '~/filters/locationHours';

const { loca } = useRoute().params //get param passed in the url

const { setLastPageB4Profile } = useLocalStorage();
const router = useRouter();

if (import.meta.client) {
    setLastPageB4Profile(router.currentRoute.value.fullPath);
}

const { page, reviews, locationData, images, faqs } = await useLocationPage(loca);

locationData.bookingQuery = 'fl=' + page.locationCode;

const heroData = {
    largeBackgroundUrl: page.heroLargeImageUrl,
    smallBackgroundUrl: page.heroSmallImageUrl,
    header1: page.header1,
    header2: page.header2
}

const hours = filterDisplayHours(page.hours);

//Team Member section
const employees = {
    hair: page.teamMembers.filter(member => member.group === 'hair'),
    nail: page.teamMembers.filter(member => member.group === 'nail'),
    spa: page.teamMembers.filter(member => member.group === 'spa')
}

const technicianTypes = [
    { technicianType: 'hair', description: 'Hair Stylists' },
    { technicianType: 'nail', description: 'Nail Technicians' },
    { technicianType: 'spa', description: 'Spa Technicians' }
].filter(type => employees[type.technicianType].length > 0);

// The address can carry a notice line above the street; only the street belongs in the markup.
useLocationPageSeo({ page, reviews, faqs, streetAddress: page.address.split(/\r?\n/).pop() });

// Neighborhood (geo stack) pages linked from the stack section
const locationStackPages = await useLocationStackPages(loca);
</script>

<style scoped></style>