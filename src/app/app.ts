import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produit } from './Produit';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [FormsModule, CommonModule],
})
export class App {
  listeProduits: Produit[] = [
    new Produit('Amstel', 10000, 26),
    new Produit('Primus Grand', 5000, 50),
    new Produit('Primus Petit', 4000, 4),
    new Produit('Bock', 8000, 16),
    new Produit('Amstel Bright', 7000, 0),
  ];
}
