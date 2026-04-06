import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CLIENT_FORM_FIELDS } from '../../config';
import { Client } from '../../models';
import { ClientService } from '../../services/client.service';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-client-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-page.component.html',
  styleUrl: './client-page.component.css'
})
export class ClientPageComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);
  private readonly client_Service = inject(ClientService);
  public readonly loadering_Service = inject(LoaderService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly DefaultsReading = {
    accountNumber: 'Auto-generated',
    bankCard: 'Auto-generated'
  };

  public readonly fields = CLIENT_FORM_FIELDS;
  public client: Client = this.createEmptyClient();

  public readonly Ready = signal(false);
  public readonly errorMessage = signal('');
  public readonly submiting_Error = signal('');
  public readonly submiting_Success = signal('');
  public readonly isSubmitting = signal(false);

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.loadClient();
  }

  public reload(): void {
    this.loadClient();
  }

  private loadClient(): void {
    this.Ready.set(false);
    this.clearMessages();
    this.loadering_Service.show('Loading client data...');

    this.client_Service
      .getClient()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (client) => this.Client_Load_Success(client),
        error: (error: Error) => this.Client_Load_Error(error)
      });
  }

  public submitClientDetails(form: NgForm): void {
    this.clearSubmitMessages();

    if (form.invalid) {
      this.markFormControlsAsTouched(form);
      return;
    }

    this.isSubmitting.set(true);

    this.client_Service
      .addMockTransaction(this.client)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: () => this.SubmitSuccess(form),
        error: (error: Error) => this.Submit_Error(error)
      });
  }

  private createEmptyClient(): Client {
    return {
      name: '',
      secondName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      country: '',
      accountNumber: this.DefaultsReading.accountNumber,
      bankCard: this.DefaultsReading.bankCard
    };
  }

  private clearMessages(): void {
    this.errorMessage.set('');
    this.clearSubmitMessages();
  }

  private clearSubmitMessages(): void {
    this.submiting_Error.set('');
    this.submiting_Success.set('');
  }

  private markFormControlsAsTouched(form: NgForm): void {
    Object.values(form.controls).forEach((control) => {
      control.markAsTouched();
      control.markAsDirty();
    });
  }

  private Client_Load_Success(client: Client): void {
    this.DefaultsReading.accountNumber = client.accountNumber;
    this.DefaultsReading.bankCard = client.bankCard;
    this.client = client;
    this.Ready.set(true);
    this.loadering_Service.hide();
  }

  private Client_Load_Error(error: Error): void {
    this.errorMessage.set(error.message);
    this.loadering_Service.hide();
  }

  private SubmitSuccess(form: NgForm): void {
    this.client = this.createEmptyClient();
    form.resetForm(this.client);
    this.submiting_Success.set('Client details submitted and a mock transaction was added.');
    this.isSubmitting.set(false);
  }

  private Submit_Error(error: Error): void {
    this.submiting_Error.set(error.message);
    this.isSubmitting.set(false);
  }
}
