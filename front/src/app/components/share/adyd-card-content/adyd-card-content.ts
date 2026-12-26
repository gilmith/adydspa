import {Component, computed, effect, inject, input, signal, Signal} from '@angular/core';
import {AdminDirective, CardItem, PlayerDirective} from "@gilmith/components";
import {ADYD_CARD_CONTENT_CONTEXT, CardContentInterface} from './card.content.interface';

@Component({
  imports: [
    AdminDirective,
    PlayerDirective
  ],
  selector: 'adyd-card-content',
  styleUrl: './adyd-card-content.css',
  templateUrl: './adyd-card-content.html',
})
export class AdydCardContent {

  public id = input.required<number>();
  public showButtons = input.required<boolean>();
  public cardItemInput = input.required<CardItem>();
  public readonly description = computed(() => this.cardItemInput().description);
  public readonly imageUrl = computed(() => this.cardItemInput().url);
  public readonly title = computed(() => this.cardItemInput().title);
  private readonly context = inject<CardContentInterface>(ADYD_CARD_CONTENT_CONTEXT);

  public readonly deleteResult = signal<boolean | null>(null);
  private readonly pendingDelete = signal<Signal<boolean | null> | null>(null);
  constructor() {
    effect(() => {
      const pending = this.pendingDelete();
      if (!pending) {
        return;
      }
      const value = pending();
      if (value !== null) {
        this.deleteResult.set(value);   // el grid decide qué hacer (dispatch + cerrar modal)
      }
    });
  }

  protected edit(id: number): void { this.context.onEdit(id); }
  protected onDelete(id: number): void { this.pendingDelete.set(this.context.onDelete(id)); }
  protected onSelect(): void { this.context.onSelected(this.id()); }

}
