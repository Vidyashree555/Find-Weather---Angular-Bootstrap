import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApixuService } from '../apixu.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
  public weatherSearchForm: FormGroup;
  public weatherData: any;
  public isLoading = false;
  public errorMessage = '';
  public recentSearches: string[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private apixuService: ApixuService) { }

  ngOnInit(): void {
    this.weatherSearchForm = this.formBuilder.group({
      location: ['']
    })
  }

  sendToAPIXU(formValues) {
    const location = formValues.location && formValues.location.trim();
    if (!location) {
      this.errorMessage = 'Please enter a location to search.';
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;
    this.apixuService.getWeather(location).subscribe({
      next: (data) => {
        this.weatherData = data;
        // keep recent searches (unique, latest first, max 5)
        this.recentSearches = [location, ...this.recentSearches.filter(s => s.toLowerCase() !== location.toLowerCase())].slice(0,5);
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Unable to fetch weather. Please try again.';
        console.error('Weather API error', err);
        this.isLoading = false;
      }
    });
  }

  // helper to trigger search from recent item
  searchLocation(location: string) {
    this.weatherSearchForm.patchValue({ location });
    this.sendToAPIXU({ location });
  }

}
