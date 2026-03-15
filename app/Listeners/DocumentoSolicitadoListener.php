<?php

namespace App\Listeners;

use App\Events\DocumentoSolicitado;
use App\Mail\SolicitarDocumentoAdicional;
use App\Mail\SolicitudIniciadaMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;

class DocumentoSolicitadoListener
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(DocumentoSolicitado $event): void
    {
        $emails = array_filter(
            [
                $event->requisito->solicitud->m_cliente->mail_inst,
                $event->requisito->solicitud->m_cliente->mail_pers,
            ],
            fn($email) => filter_var($email, FILTER_VALIDATE_EMAIL)
        );

        Mail::to($emails)
            ->send(new SolicitarDocumentoAdicional($event->requisito));
    }
}
