<template>
    <section class="bg-primary-900 w-full h-[95px]  lg:h-[120px] flex items-end">
        <div class="bg-primary-900 w-full bg-repeat bg-[url('/images/icons/gold-line.webp')] h-[3px]"></div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 bg-primary-900">
        <!-- Left column -->

        <div class="text-primary-100 flex flex-col justify-between p-6 md:p-12">
            <div>
                <h1 class="k-section-title uppercase pt-2">
                    Kenneth's<br />Academy Salon
                </h1>
            </div>

            <div class="mt-6 md:mt-0 k-para-text lg:pb-10">
                <div>
                    When you book an appointment at The Academy Salon, you'll be paired with an apprentice who is on
                    the brink of graduating to become a full-service stylist in one of Kenneth's 9 central Ohio
                    locations.
                </div>

                <div class="mt-5">
                    Reserve an Academy appointment today to receive the same hair services available in
                    our other salons, but at a discounted rate. It's an incredible value with no compromise on quality.
                </div>

                <BookNowButton
                    class="hover:text-primary-500 k-section-link font-bold underline uppercase underline-offset-4 transition rounded py-3 inline-block mt-2">
                    <span aria-hidden="true">Book Now @ The Academy Salon →</span>
                    <span class="sr-only">Book now at Kenneth's Academy Salon</span>
                </BookNowButton>
            </div>

        </div>

        <!-- Right column -->
        <div class="flex items-center justify-center">
            <img src="/images/locations/academy/academy-training-hair-salon.webp" loading="eager" fetchpriority="high"
                alt="Training Hair Salon School" class="w-full aspect-square object-cover" />
        </div>
    </section>

    <location-map-address :locationData="locationData" />

    <location-hours-services :hours="hours" :locationCode="page.locationCode" />

    <testimonial-section :reviews="reviews" :rating="page.rating?.rating"
        :review-count="page.rating?.reviews" :review-url="page.rating?.gmbUrl" />

    <section class="grid grid-cols-1 md:grid-cols-2 bg-primary-900">
        <!-- Left column -->

        <div class="text-primary-100 flex flex-col justify-between p-6 md:p-12">
            <div>
                <h2 class="k-section-title uppercase pt-2">
                    What to expect at your academy appointment
                </h2>
            </div>

            <div class="mt-6 md:mt-0 k-para-text lg:pb-10">
                <div>
                    Hair appointments at The Academy Salon are much like your regular salon visits. Each apprentice is
                    at the final stage of our training process, working confidently and skillfully while instructors are
                    on standby to provide support or guidance. While professional hair services and results are
                    guaranteed, please keep in mind that apprentices are still in training.
                </div>

                <div>
                    <BookNowButton
                        class="hover:text-primary-500 k-section-link font-bold underline uppercase underline-offset-4 transition rounded py-3 inline-block mt-2">
                        <span aria-hidden="true">Book Now →</span>
                        <span class="sr-only">Book now at Kenneth's Academy Salon</span>
                    </BookNowButton>

                </div>
                <div class="hidden">
                    <a href="#"
                        class="hover:text-primary-500 k-section-link font-bold underline uppercase underline-offset-4 transition rounded py-3 inline-block mt-2">
                        <span aria-hidden="true">View Detailed Pricing</span>
                        <span class="sr-only">View detailed pricing for Kenneth's Academy Salon</span>
                    </a>
                </div>
            </div>
        </div>

        <!-- Right column -->
        <div class="flex items-center justify-center">
            <img src="/images/locations/academy/academy-training-salon-expectations.webp"
                alt="What to expect at our academy hair salon" class="w-full aspect-square object-cover" loading="lazy"
                decoding="async" fetchpriority="low" />
        </div>
    </section>

    <section class="relative z-10 flex items-center h-full py-5 md:py-12 bg-primary-100 text-primary-900 w-full">
        <div class="px-5 md:px-10 text-center mx-auto">
            <h2 class="k-section-title font-light uppercase">
                Model for a Trainee
            </h2>
            <p class="k-para-text md:w-[50%] mt-4 mx-auto">
                Our Model Program helps our earlier-stage trainees refine their skills under the supervision of expert
                instructors. Model appointments are offered at an even greater discount than our Academy Appointments,
                and take place in a classroom setting under the supervision of our expert instructors.
            </p>
        </div>
    </section>

    <location-image-grid :images="images" />

    <faq-section :faq-data="faqs" />

    <section class="hair-quiz-section py-8 px-4 bg-primary-500 text-primary-900 full">
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-top">
            <!-- Left Column: Heading and Offer -->
            <div class="items-start">
                <h2 class="k-section-title mb-4 uppercase">A Quick Disclaimer for Our Clients</h2>
            </div>
            <!-- Right Column: Description and Action -->
            <div>
                <p class="k-para-text mb-4">
                    Booking at Kenneth's Academy means you'll receive service from an apprentice stylist in the final
                    stages of our master's training program. While our apprentice stylists are highly skilled and
                    professionally trained, please understand their unique status as trainees. Our Kenneth's Academy
                    team is dedicated to delivering top-tier results under trusted supervision.
                </p>
            </div>
        </div>
    </section>

    <location-stack-section :stackText="page.stackText"
        :stackUrl="page.stackUrl"
        :imageUrl="page.stackImageUrl" :stackPages="locationStackPages" />

</template>

<script setup>
import { dataGlobal } from '~/composables/dataGlobal';
import { filterDisplayHours } from '~/filters/locationHours';

dataGlobal.sideBarVisible = false;

const { page, reviews, locationData, images, faqs } = await useLocationPage('academy');

const hours = filterDisplayHours(page.hours);

// The Academy shows the street as the heading and the suite on the address line.
useLocationPageSeo({ page, reviews, faqs, streetAddress: `${page.centerLabel} ${page.address}` });

// Neighborhood (geo stack) pages linked from the stack section
const locationStackPages = await useLocationStackPages('academy');
</script>

<style scoped></style>