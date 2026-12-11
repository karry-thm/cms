import { getPayload } from "payload"
import config from '@payload-config'

export default async function EinsaetzePage() {
    const payload = await getPayload({config});

    const einsaetze = await payload.find({
        collection: 'einsaetze',
        overrideAccess: true,
    })

    return <div>
        {einsaetze.docs.map((einsatz)=><div key={einsatz.id}><span>{einsatz.Art}</span><span>{einsatz.Stichwort}</span><span>{einsatz.Ort}</span></div>)}
    </div>
}