"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const openmeteo_1 = require("@atombrenner/openmeteo");
const params = {
    latitude: 52.52,
    longitude: 13.41,
    hourly: ["temperature_2m", "relative_humidity_2m", "dew_point_2m", "precipitation_probability", "precipitation"],
};
const url = "https://api.open-meteo.com/v1/forecast";
const responses = await (0, openmeteo_1.fetchWeatherData)(url, params);
// Process first location. Add a for-loop for multiple locations or weather models
const response = responses[0];
// Attributes for timezone and location
const latitude = response.latitude();
const longitude = response.longitude();
const elevation = response.elevation();
const utcOffsetSeconds = response.utcOffsetSeconds();
console.log(`\nCoordinates: ${latitude}°N ${longitude}°E`, `\nElevation: ${elevation}m asl`, `\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`);
const hourly = response.hourly();
// Note: The order of weather variables in the URL query and the indices below need to match!
const weatherData = {
    hourly: {
        time: Array.from({ length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() }, (_, i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)),
        temperature_2m: hourly.variables(0).valuesArray(),
        relative_humidity_2m: hourly.variables(1).valuesArray(),
        dew_point_2m: hourly.variables(2).valuesArray(),
        precipitation_probability: hourly.variables(3).valuesArray(),
        precipitation: hourly.variables(4).valuesArray(),
    },
};
// The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
console.log("\nHourly data:\n", weatherData.hourly);
//# sourceMappingURL=index.js.map