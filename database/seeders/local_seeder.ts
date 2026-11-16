import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'
import app from '@adonisjs/core/services/app'

export default class extends BaseSeeder {
  static environment = ['development', 'test']
  async run() {
    if (app.inProduction) throw new Error('Seed local interdit en production')
    // Intentionally no fake coach, customers, transactions or official prices.
    await db
      .table('site_contents')
      .insert({
        key: 'hero_subtitle',
        body: 'Votre ambition mérite un entraînement à sa mesure. Des séances personnalisées pour faire évoluer votre jeu, un objectif à la fois.',
      })
      .onConflict('key')
      .ignore()
  }
}
