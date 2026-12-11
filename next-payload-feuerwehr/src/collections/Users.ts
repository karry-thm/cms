import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'Rolle',
      type: 'select',
      options: [
        { label: 'Wehrführer', value: 'wf' },
        { label: 'Einsatzleiter', value: 'el' },
      ]
    }
  ],
}
