<?php

namespace App\Listeners;

use App\Events\SolicitudIniciada;
use App\Mail\SolicitudIniciadaMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;

class SolicitudIniciadaListener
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
    public function handle(SolicitudIniciada $event): void
    {
        $emails = array_filter(
            [
                $event->solicitud->m_cliente->mail_inst,
                $event->solicitud->m_cliente->mail_pers,
            ],
            fn($email) => filter_var($email, FILTER_VALIDATE_EMAIL)
        );

        Mail::to($emails)
            ->send(new SolicitudIniciadaMail($event->solicitud));
    }
}
