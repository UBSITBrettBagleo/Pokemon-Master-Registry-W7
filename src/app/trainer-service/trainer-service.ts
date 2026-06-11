import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private registry = signal([
    {
      name:'Ash Ketchum',
      team:['Pikachu', 'Charizard'],
      items:['Light Ball', 'Charizardite Y']
    },
    {
      name:'Misty',
      team:['Starmie', 'Psyduck', 'Gyrados'],
      items:['Mystic Water', 'None', 'Gyrados']
    },
    {
      name:'Bilbo Baggins',
      team:['Snorlax', 'Sableye', 'Smeargle'],
      items:['Sitrus Berry', 'Amulet Coin', 'None']
    },
    {
      name:'Darrow Of Lykos',
      team:['Gallade', 'Corviknight', 'Bisharp'],
      items:['Choice Band', 'Metal Coat', 'None']
    },
    {
      name:'Mordecai',
      team:['Zigzagoon', 'Slaking', 'Toxtricity'],
      items:['Miracle Seed', 'Leftovers', 'Throat Spray']
    },
  ]);
  trainers = this.registry.asReadonly();
}
