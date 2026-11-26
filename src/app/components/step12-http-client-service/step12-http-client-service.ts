import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JokeService } from 'src/app/shared/services/joke.service';
import { Observable } from 'rxjs';
import { ChuckNorrisJoke, DadJoke } from 'src/app/shared/interfaces/jokes';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-step12-http-client-service',
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './step12-http-client-service.html',
  styleUrl: './step12-http-client-service.css',
})
export class Step12HttpClientService {
  
  jokesService = inject(JokeService);
  // dadJoke: string = '';
  // chuckNorrisJoke: string = '';

  // Επειδή υπάρχει καθυστέρηση στο να εμφανίσει τα αποτελέσματα χρησιμοποιούμε observable
  // Διαφορετικά signal 
  dadJoke$!: Observable<DadJoke>;
  chuckNorrisJoke$!: Observable<ChuckNorrisJoke>;
  
  // Με signal
  // dadJokeSignal = this.jokesService.dadJok;
  
  ngOnInit(): void {
    // this.jokesService.getDadJoke().subscribe((data) => {
    //   this.dadJoke = data.joke;
    // });
    // this.jokesService.getChuckNorrisJoke().subscribe((data) => {
    //   this.chuckNorrisJoke = data.value;
    // });
    // this.refreshDadJoke();
    // this.refreshChuckNorrisJoke();
  }
  // Επειδή υπάρχει καθυστέρηση στο να εμφανίσει τα αποτελέσματα χρησιμοποιούμε observable
  // Διαφορετικά signal 
  refreshDadJoke() {
    // this.jokesService.getDadJoke().subscribe((data) => {
    //   this.dadJoke = data.joke;
    // });

    // With observable
    this.dadJoke$ = this.jokesService.getDadJoke();
    this.dadJoke$.subscribe(data => {
      console.log(data);
    });

    // Με signal
    // this.dadJokeSignal.set(data.joke);
    // this.dadJoke = this.dadJokeSignal()
  }

  refreshChuckNorrisJoke() {
    // this.jokesService.getChuckNorrisJoke().subscribe((data) => {
    // this.jokesService.getChuckNorrisJoke().subscribe((data: {value: string}) => {
    //   this.chuckNorrisJoke = data.value;
    // });
    // With observable
    this.chuckNorrisJoke$ = this.jokesService.getChuckNorrisJoke();
  }
}
