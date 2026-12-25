export interface WardMeasurements {
    pm25: number;
    co: number;
    nox: number;
    temp: number;
    humidity: number;
}

export interface WardHourlyReading {
    hour: string;
    pm25: number;
    co: number;
}
