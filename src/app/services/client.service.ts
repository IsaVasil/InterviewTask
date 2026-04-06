import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, combineLatest, forkJoin, map, Observable, of, shareReplay, throwError } from 'rxjs';
import { Client, Transaction } from '../models';

export interface ClientDashboardData {
  client: Client;
  transactions: Transaction[];
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly http = inject(HttpClient);
  private readonly addedTransactionsSubject = new BehaviorSubject<Transaction[]>([]);
  private readonly clientRequest$ = this.http.get<Client>('assets/client.json').pipe(
    catchError((error) => this.handleError('client profile', error)),
    shareReplay(1)
  );
  private readonly transactionsRequest$ = this.http.get<Transaction[]>('assets/transactions.json').pipe(
    catchError((error) => this.handleError('transactions', error)),
    shareReplay(1)
  );

  getClient(): Observable<Client> {
    return this.clientRequest$;
  }

  getTransactions(): Observable<Transaction[]> {
    return combineLatest([this.transactionsRequest$, this.addedTransactionsSubject]).pipe(
      map(([transactions, addedTransactions]) => [...addedTransactions, ...transactions]),
      catchError((error) => this.handleError('transactions', error))
    );
  }

  getDashboardData(): Observable<ClientDashboardData> {
    return forkJoin({
      client: this.getClient(),
      transactions: this.getTransactions()
    }).pipe(catchError((error) => this.handleError('dashboard data', error)));
  }

  addMockTransaction(client: Client): Observable<Transaction> {
    const transaction = this.createMockTransaction(client);

    this.addedTransactionsSubject.next([transaction, ...this.addedTransactionsSubject.value]);
    return of(transaction);
  }

  private createMockTransaction(client: Client): Transaction {
    return {
      id: `${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      name: `${client.name} ${client.secondName}`.trim(),
      city: client.city,
      bic: 'MOCKBIC1',
      bankCard: client.bankCard,
      amount: 125,
      type: 'Credit',
      status: 'Pending'
    };
  }

  private handleError(resource: string, error: unknown): Observable<never> {
    console.error(`Unable to load ${resource}.`, error);
    return throwError(() => new Error(`Unable to load ${resource}. Please try again.`));
  }
}
