import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-admin',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  title: string = 'Admin Dashboard';

  updateTitle(newTitle: string = 'Admin Panel') {
    this.title = newTitle;
  }

}
