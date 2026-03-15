<?php

namespace App\Jobs;

use App\Mail\FichaIngresanteMail;
use App\Models\FichaIngresante;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class SendBulkFichaIngresanteEmailJob implements ShouldQueue
{
    use Queueable;

    public $timeout = 60 * 30; // 30 minutes timeout

    public $retryAfter = 30; // Retry after 30 seconds

    /**
     * The delay between emails in seconds.
     */
    const EMAIL_DELAY_SECONDS = 5;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public FichaIngresante $fichaIngresante
    ) {
        // Delay is now handled in the controller
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // Check if email has already been sent
        if ($this->fichaIngresante->completed_at) {
            \Log::info("Email already sent for ficha ingresante {$this->fichaIngresante->id}, skipping...");
            return;
        }

        $cliente = $this->fichaIngresante->m_cliente;

        // Validate email addresses
        $toEmail = $cliente->mail_inst;
        $ccEmail = $cliente->mail_pers;

        if (!$this->isValidEmail($toEmail)) {
            \Log::warning("Invalid email address for ficha ingresante {$this->fichaIngresante->id}: {$toEmail}");
            return;
        }

        $mail = new FichaIngresanteMail(
            fichaIngresante: $this->fichaIngresante,
            mcliente: $cliente
        );

        // Build the mail
        $emailBuilder = Mail::to($toEmail);

        // Add CC if valid
        if ($ccEmail && $this->isValidEmail($ccEmail)) {
            $emailBuilder->cc($ccEmail);
        }

        // Send the email
        $emailBuilder->send($mail);

        // Update the completed_at timestamp
        $this->fichaIngresante->update([
            'notified_at' => now()
        ]);
    }

    /**
     * Validate if an email address is valid.
     */
    private function isValidEmail(?string $email): bool
    {
        if (empty($email)) {
            return false;
        }

        $validator = Validator::make(['email' => $email], [
            'email' => 'required|email:rfc,dns'
        ]);

        return !$validator->fails();
    }
}
