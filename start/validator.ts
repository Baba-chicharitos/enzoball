/*
|--------------------------------------------------------------------------
| Validator file
|--------------------------------------------------------------------------
|
| The validator file is used for configuring global transforms for VineJS.
| The transform below converts all VineJS date outputs from JavaScript
| Date objects to Luxon DateTime instances, so that validated dates are
| ready to use with Lucid models and other parts of the app that expect
| Luxon DateTime.
|
*/

import { DateTime } from 'luxon'
import vine, { VineDate, SimpleMessagesProvider } from '@vinejs/vine'

vine.messagesProvider = new SimpleMessagesProvider(
  {
    required: 'Le champ {{ field }} est obligatoire.',
    string: 'Le champ {{ field }} doit être un texte.',
    email: 'Indiquez une adresse email valide.',
    minLength: 'Le champ {{ field }} doit contenir au moins {{ min }} caractères.',
    maxLength: 'Le champ {{ field }} doit contenir au maximum {{ max }} caractères.',
    databaseUnique: 'Cette adresse email est déjà utilisée.',
    sameAs: 'Les mots de passe doivent être identiques.',
    accepted: 'Vous devez accepter cette condition.',
    boolean: 'La valeur du champ {{ field }} est invalide.',
    number: 'Le champ {{ field }} doit être un nombre.',
    min: 'La valeur du champ {{ field }} est trop petite.',
    max: 'La valeur du champ {{ field }} est trop grande.',
    in: 'Choisissez une valeur autorisée.',
    regex: 'Le format du champ {{ field }} est invalide.',
  },
  {
    fullName: 'nom complet',
    name: 'nom',
    password: 'mot de passe',
    passwordConfirmation: 'confirmation du mot de passe',
    body: 'message',
    email: 'email',
    price_cents: 'prix en centimes',
    duration_minutes: 'durée',
  }
)

declare module '@vinejs/vine/types' {
  interface VineGlobalTransforms {
    date: DateTime
  }
}

VineDate.transform((value) => DateTime.fromJSDate(value))
