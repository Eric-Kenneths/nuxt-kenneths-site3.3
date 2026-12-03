<template>
    <section class="flex flex-col md:grid lg:grid-cols-2">
        <!-- Left Column: Square Image -->
        <div class="w-full h-full flex p-5">
            <iframe aria-label="Map to a Kenneth's Location"
                class="mx-auto grayscale hover:grayscale-0 transition w-full h-80 md:h-130" loading="lazy"
                :src="locationData.mapUrl"></iframe>
        </div>

        <!-- Right Column: Three Vertical Divs -->
        <div class="grid flex px-4 md:px-12 bg-primary-900 text-white min-h-80 md:min-h-120 h-full">
            <!-- Top Div: Large Text, Top Aligned -->
            <div class="flex items-start">
                <div class="grid space-y-6">
                    <h2 class="k-section-title pt-10 md:pt-20 uppercase">
                        {{ locationData.center }}
                    </h2>
                    <div class="uppercase text-2xl">
                        <div v-if="isMillRun" class="mb-2">
                            {{ millRunMoveMessage }}
                        </div>
                        <div v-if="isNewAlbany" class="mb-2 text-yellow-200">
                            <div class="text-lg normal-case"><span class="font-bold">NEW ALBANY SPA REMODELING NOTICE</span><br>Beginning January 4, 2027, our New Albany Spa will be undergoing a remodel. During this time, our spa technicians will be working at other locations.<br><span class="font-bold">Our hair salon will remain OPEN!</span></div>
                            <div class="cursor-pointer underline text-lg normal-case" @click="showTechniciansOtherLocation('NG')">Click to find your spa technician.</div>
                        </div>

                        <a :href="locationData.directionsUrl" target="_blank" class="cursor-pointer underline">
                            <span :class="{ 'whitespace-pre-line': isMillRun }">
                                {{ displayAddress }}
                            </span><br />

                            {{ locationData.city }}, {{ locationData.state }} {{ locationData.zipCode }}
                        </a>
                    </div>
                    <div class="text-2xl">
                        <a href="tel:+16145385800">(614) 538-5800</a>
                    </div>
                    <!-- <div v-if="locationData.locationCode === 'MR'" class="pt-2 text-yellow-200">
                        <div class="text-lg text-black bg-yellow-300 px-1">
                            *This entire location is moving 6 miles away! <strong>Appointments on and after April 13 will take place at</strong>,
                        </div>
                        <div class="uppercase text-2xl">
                            <a href="https://maps.app.goo.gl/jSVx5QjCTabBhYit6" target="_blank" class="cursor-pointer underline">
                                4525 Wathen Dr<br /> Hilliard, Ohio 43026
                            </a>
                        </div>
                    </div> -->
                </div>
            </div>

            <!-- Bottom Div: Bottom Aligned Text -->
            <div class="flex items-end pb-5 md:pb-10">
                <BookNowButton class="hover:text-primary-700 k-section-link underline underline-offset-4 transition rounded py-3 inline-block mt-2 font-bold" :query="locationData.bookingQuery">{{ locationData.bookingText }}</BookNowButton>
            </div>
        </div>
        <TechniciansOtherLocation />
    </section>
</template>

<script setup>
import { computed } from 'vue';
import { useTechniciansOtherLocationStore } from '@/stores/location/techniciansOtherLocationStore';

const techniciansStore = useTechniciansOtherLocationStore();

const props = defineProps({
    locationData: {
        type: Object,
        required: true
    }
});

const isNewAlbany = computed(() =>
    props.locationData?.locationCode?.trim().toUpperCase() === 'NG'
);

const isMillRun = computed(() =>
    props.locationData?.locationCode?.trim().toUpperCase() === 'MR'
);

const addressLines = computed(() =>
    props.locationData?.address
        ? props.locationData.address.split(/\r?\n/)
        : []
);

const millRunMoveMessage = computed(() =>
    isMillRun.value ? addressLines.value[0] : ''
);

const displayAddress = computed(() => {
    if (!isMillRun.value) {
        return props.locationData?.address ?? '';
    }

    return addressLines.value.slice(1).join('\n');
});

async function showTechniciansOtherLocation(locationCode) {
    try {
        await techniciansStore.show(locationCode);
    } catch {
        // Dialog stays closed; the notice itself still says technicians are at other locations.
    }
}
</script>

<style scoped></style>