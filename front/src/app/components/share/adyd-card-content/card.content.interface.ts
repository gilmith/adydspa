import {InjectionToken, Signal} from "@angular/core";

export interface CardContentInterface {

  onEdit(id: number): void;
  onDelete(id: number): Signal<boolean | null>;
  onSelected(id: number): void;
}

export const ADYD_CARD_CONTENT_CONTEXT = new InjectionToken<CardContentInterface>('ADYD_CARD_CONTENT_CONTEXT');
