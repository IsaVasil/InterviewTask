import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AmountFormatPipe } from '../../shared/pipes/amount-format.pipe';
import { EuroDatePipe } from '../../shared/pipes/euro-date.pipe';
import { Transaction } from '../../models';
import { ClientService } from '../../services/client.service';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-transactions-page',
  standalone: true,
  imports: [CommonModule, FormsModule, AmountFormatPipe, EuroDatePipe],
  templateUrl: './transactions-page.component.html',
  styleUrl: './transactions-page.component.css'
})
export class TransactionsPageComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);
  private readonly client_Service = inject(ClientService);
  public readonly loading_Service = inject(LoaderService);
  private readonly platformId = inject(PLATFORM_ID);

  public transactions: Transaction[] = [];
  public nameFilter = '';
  public statusFilter = '';
  public chosenTransaction: Transaction | null = null;
  public readonly isReady = signal(false);
  public readonly errorMessage = signal('');

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.loading_Transactions();
  }

  public reload(): void {
    this.loading_Transactions();
  }

  public openDetails(transaction: Transaction): void {
    this.chosenTransaction = transaction;
  }

  public closeDetails(): void {
    this.chosenTransaction = null;
  }

  private loading_Transactions(): void {
    this.isReady.set(false);
    this.errorMessage.set('');
    this.loading_Service.show('Loading transactions...');

    this.client_Service
      .getTransactions()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (transactions) => this.handleTransactionsLoadSuccess(transactions),
        error: (error: Error) => this.handleTransactionsLoadError(error)
      });
  }

  public get filteredTransactions(): Transaction[] {
    const nameQuery = this.nameFilter.trim().toLowerCase();
    const statusQuery = this.statusFilter.trim().toLowerCase();

    return this.transactions.filter((transaction) => {
      const normalizedName = transaction.name.toLowerCase();
      const normalizedStatus = transaction.status.toLowerCase();

      const matchesName = !nameQuery || normalizedName.includes(nameQuery);
      const matchesStatus = !statusQuery || normalizedStatus.includes(statusQuery);

      return matchesName && matchesStatus;
    });
  }

  private handleTransactionsLoadSuccess(transactions: Transaction[]): void {
    this.transactions = transactions;
    this.isReady.set(true);
    this.loading_Service.hide();
  }

  private handleTransactionsLoadError(error: Error): void {
    this.errorMessage.set(error.message);
    this.loading_Service.hide();
  }
}
