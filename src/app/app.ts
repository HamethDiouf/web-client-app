import { Component } from "@angular/core";
import { Login } from "./auth/login/login";
import { Admin } from "./admin/admin";

// import { Admin } from "./admin/admin";

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [Admin]
})

export class AppComponent {
  title: string = 'Mouha Tech';

  // changeTile(titleTwo: string = 'Angular Application') {
  //   this.title = titleTwo
  // }

  // update(newTitle: string = 'Cheikhou Tech') {
  //   this.title = newTitle;
  // }
}

// Il est possible d’ajouter un paramètre newTitle à une méthode
// pour lui permettre de recevoir une valeur dynamique, avec la possibilité
// de définir une valeur par défaut si aucun argument n’est fourni.
