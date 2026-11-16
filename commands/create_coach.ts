import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import User from '#models/user'

export default class CreateCoach extends BaseCommand {
  static commandName = 'coach:create'
  static description = 'Créer le compte privé du coach (aucun mot de passe en argument)'
  static options: CommandOptions = { startApp: true }
  async run() {
    const emailInput = await this.prompt.ask('Adresse email du coach')
    const nameInput = await this.prompt.ask('Nom du coach')
    const email = emailInput.trim().toLowerCase()
    const fullName = nameInput.trim()
    const password = await this.prompt.secure('Mot de passe (12 caractères minimum)')
    const confirmation = await this.prompt.secure('Confirmer le mot de passe')
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !fullName ||
      password.length < 12 ||
      password.length > 128 ||
      password !== confirmation
    ) {
      this.logger.error('Informations invalides. Aucun compte créé.')
      this.exitCode = 1
      return
    }
    if (await User.findBy('email', email)) {
      this.logger.error('Cette adresse existe déjà. Aucun rôle modifié.')
      this.exitCode = 1
      return
    }
    await User.create({ email, fullName, password, role: 'admin' })
    this.logger.success('Compte coach créé. Connectez-vous sur /connexion.')
  }
}
