import type { Access, CollectionConfig } from 'payload'

const loggedInOrPublished:Access = ({ req: { user }, data }) => {
    return Boolean(user)?true: {
        _status: {
            equals: 'published'
        }
    }
}

const isEinsatzleiter: Access = ({ req: { user }, data }) => {
    return Boolean(user?.Rolle === "el");
}

const isWehrfuehrung: Access = ({ req: { user }, data }) => {
    return Boolean(user?.Rolle === "wf");
}

export const deleteAccess: Access = ({ req: { user } }) => {
  if (!user) return false;

  if (user.Rolle === 'wf') {
    return {
      _status: {
        equals: 'published',
      },
    };
  }

  if (user.Rolle === 'el') {
    // TODO: implementieren --> Korrekt!!!
    return true;
  }

  return false;
};

export const Einaetze: CollectionConfig = {
  slug: 'einsaetze',
  access: {
    read: loggedInOrPublished,
    create: isEinsatzleiter,
    update: isEinsatzleiter,
    delete: deleteAccess
  },
  versions: {
    drafts: true,
    maxPerDoc: 5
  },
  fields: [
    {
      name: 'Art',
      type: 'text',
      required: true,
    },{
      name: 'Stichwort',
      type: 'text',
      required: true,
    },{
      name: 'Ort',
      type: 'text',
      required: true,
    },{
      name: 'Bericht',
      type: 'richText',
      required: true,
    },
  ],
}
