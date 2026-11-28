import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-information',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contact-information.html',
  styleUrl: './contact-information.scss',
})
export class ContactInformation {}
