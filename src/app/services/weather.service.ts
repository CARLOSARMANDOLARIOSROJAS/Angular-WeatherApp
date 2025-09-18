import { Injectable } from '@angular/core';
import {  HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class WeatherService {

  URI: string = '';
  apiKey: string = '45f5b2a13e0c1ad805191c99d0077e34';

  constructor(private httpClient: HttpClient) { 
    this.URI = `https://api.openweathermap.org/data/2.5/weather?appid=${this.apiKey}&units=metric&q=`;
  }

  getWeatherData(city: string, code: string) {
   return this.httpClient.get(`${this.URI}${city},${code}`);
  }

}
