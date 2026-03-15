<?php

namespace App\Mail;

use App\Models\FichaIngresante;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class FichaIngresanteMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(
        public FichaIngresante $fichaIngresante,
        public MCliente $mcliente
    ) {
        //
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '🎓 ¡Bienvenido a la USMP! Completa tu ficha de ingresante',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'mail.ficha-ingresante-mail',
            with: [
                'fichaIngresante' => $this->fichaIngresante,
                'mcliente' => $this->mcliente,
                'completeUrl' => route('ficha-ingresantes.complete', $this->fichaIngresante),
            ]
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
