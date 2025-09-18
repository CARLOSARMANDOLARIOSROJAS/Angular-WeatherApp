import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // 👈 necesario para *ngIf, *ngFor
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  standalone: true,               // 👈 esto faltaba
  imports: [RouterOutlet, CommonModule], // 👈 ahora sí tienes ngIf disponible
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  weather: any;
  errorMessage: string = '';

  constructor(private weatherService: WeatherService) { }

  ngOnInit() { }

  getWeather(cityName: string, countryCode: string) {
    this.weatherService.getWeatherData(cityName, countryCode).subscribe(
      (data) => {
        this.weather = data;
        this.errorMessage = '';
        console.log(this.weather);
      },
      (error) => {
        this.errorMessage = 'Error fetching weather data. Please check your input.';
        setTimeout(() => {
          this.weather = null; // Limpiar datos anteriores en caso de error
          this.errorMessage = '';
        }, 1200);
      }
    );
  }

  submitLocation(cityName: HTMLInputElement, countryCode: HTMLInputElement) {
    const city = cityName.value.trim();
    const country = countryCode.value.trim();
    if (!city || !country) {
      this.errorMessage = 'Please enter both city and country code.';
      setTimeout(() => {
        this.errorMessage = '';
      }, 1200);
      return false;
    }
    if (country.length !== 2) {
      this.errorMessage = 'Country code must be 2 letters (e.g. US, UK, AR).';
      setTimeout(() => {
        this.errorMessage = '';
      }, 1200);
      return false;
    }
    this.errorMessage = '';
    this.getWeather(city, country);
    // limpiar campos
    cityName.value = '';
    countryCode.value = '';
    cityName.focus();
    return false;
  }
}
