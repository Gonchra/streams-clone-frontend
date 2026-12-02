import { z } from 'zod'
import { languages } from '@/libs/i18n/config'

export const changeNotificationsSettingsSchema = z.object({
	siteNotifications: z.boolean(),
	telegramNotifications: z.boolean(),
})

export type TypeChangeNotificationsSettingsSchema = z.infer<typeof changeNotificationsSettingsSchema>