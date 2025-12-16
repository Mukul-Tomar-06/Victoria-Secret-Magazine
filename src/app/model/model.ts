import { Component } from '@angular/core';

@Component({
  selector: 'app-model',
  templateUrl: './model.html',
  styleUrls: ['./model.css']
})
export class ModelComponent {
  models = [
    { id: 1, name: "Adriana Lima", img: "assets/Adriana Lima/img2.avif" },
    { id: 2, name: "Gigi Hadid", img: "assets/Gigi Hadid/img1.avif" },
    { id: 3, name: "Irina Shayk", img: "assets/Irina/img1.avif" },
    { id: 4, name: "Karol G", img: "assets/KarolG/img1.avif" },
    { id: 5, name: "Lily", img: "assets/Lily/img.avif" },
    { id: 6, name: "Rosie HW", img: "assets/Rosie HW/img1.webp" },
    { id: 7, name: "Madison Beer", img: "assets/Madison Beer/img1.avif" },
    { id: 8, name: "Izabel Goulart", img: "assets/Izabel Goulart/img1.webp" },
    { id: 9, name: "Bella Hadid", img: "assets/Bella Hadid/img1.avif" },
    { id: 10, name: "Candice", img: "assets/Candice/img2.avif" },
    { id: 11, name: "Barbara Palvin", img: "assets/Barbara Palvin/img1.webp" },
  ];
}
