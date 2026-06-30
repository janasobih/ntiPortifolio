import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/service/contact-service';
import { IContact } from '../../core/model/contact.model';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  constructor(
    private contactservice: ContactService,

    private cdr: ChangeDetectorRef,
  ) {}

  contactForm!: FormGroup;

  ngOnInit(): void {
    this.contactservice.getContact().subscribe((data) => {
      this.contacts = data;
      console.log(data);
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      return;
    }
  }

  contacts: IContact[] = [];
}
