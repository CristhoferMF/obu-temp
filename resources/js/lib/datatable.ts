import url from '@/utils/es-ES.json';
import 'datatables.net-buttons-dt';
import 'datatables.net-buttons/js/buttons.html5.mjs';
import 'datatables.net-buttons/js/buttons.print.mjs';
import DT from 'datatables.net-dt';
import jszip from 'jszip';
import pdfmake from 'pdfmake';

DT.Buttons.jszip(jszip);
DT.Buttons.pdfMake(pdfmake);

import { cn } from './utils';

DT.defaults.language = url;
DT.ext.classes = {
    ...DT.ext.classes,
    info: {
        container: 'text-sm max-w-sm',
    },
    processing: {
        container: cn(DT.ext.classes.processing.container, 'rounded-xl bg-white/90 shadow'),
    },
    paging: {
        ...DT.ext.classes.paging,
        container: 'dt-paging text-sm flex justify-end mt-2 md:mt-0',
        active: '!font-bold !bg-primary !text-primary-foreground',
        button: 'flex min-w-6 min-h-6 items-center justify-center rounded-sm px-2 text-foreground hover:text-primary',
        disabled: '',
    },
    thead: {
        ...DT.ext.classes.thead,
        cell: '!px-2',
        row: 'bg-muted',
    },
};

export default DT;
