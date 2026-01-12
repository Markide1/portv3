import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { ContactInfo, ContactForm } from '../../models/contact.model';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
})
export class ContactComponent implements OnInit {
  contactInfo!: ContactInfo;
  form: ContactForm = {
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  };
  isSubmitting = false;
  statusMessage = '';
  isError = false;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.contactInfo = this.dataService.getContactInfo();
  }

  get cleanPhone(): string {
    return this.contactInfo?.phone?.replace(/\s+/g, '') || '';
  }

  async onSubmit() {
    this.isSubmitting = true;

    try {
      const serviceId = 'service_devmail';
      const templateId = 'template_jtnyfzu';
      const publicKey = 'yL67veS68GcByv1He';

      const templateParams = {
        from_name: `${this.form.firstName} ${this.form.lastName}`,
        to_name: 'Mark Ndwiga',
        from_email: this.form.email,
        to_email: 'markndwiga@gmail.com',
        subject: this.form.subject,
        message: this.form.message
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      this.statusMessage = 'Thank you, will reach back in a few.';
      this.isError = false;
      this.resetForm();
      setTimeout(() => (this.statusMessage = ''), 4000);
    } catch (error) {
      console.error('Failed to send email:', error);
      this.statusMessage = 'Oops! Please try again later.';
      this.isError = true;
      setTimeout(() => (this.statusMessage = ''), 4000);
    } finally {
      this.isSubmitting = false;
    }
  }

  resetForm(): void {
    this.form = {
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}