import { strictObject } from '../../../utilities/zod.js'
import { defineCLICommand } from '../../defineCLICommand.js'
import { generateImportMap } from './generateImportMap.js'

export const createGenerateImportMapCommand = defineCLICommand({
  description: 'Generate the admin import map.',
  handler: async ({ getConfig }) => {
    await generateImportMap(await getConfig())
  },
  helpGroup: 'Core commands',
  input: strictObject({}),
})
