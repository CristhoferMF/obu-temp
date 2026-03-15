import { ADJUNTO_TIPO_REQUISITO } from "@/utils/constants";

type Props = string | { className: string };

const isTipoAdjuntoRequisito: (req: Props) => boolean = (req) => {
    if (typeof req === 'string') {
        return req === ADJUNTO_TIPO_REQUISITO;
    }
    return req.className === ADJUNTO_TIPO_REQUISITO;
}

export default isTipoAdjuntoRequisito;
