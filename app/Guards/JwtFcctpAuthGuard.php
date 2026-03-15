<?php

namespace App\Guards;

use FcctpUsmp\AuthFcctpProvider\AuthFcctpProvider;
use Illuminate\Auth\GuardHelpers;
use Illuminate\Contracts\Auth\StatefulGuard;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Http\Request;

class JwtFcctpAuthGuard implements StatefulGuard
{
    use GuardHelpers;

    public function __construct(
        protected Request $request
    ) {
    }

    /**
     * Retorna el usuario autenticado actual.
     */
    public function user()
    {
        if ($this->user instanceof Authenticatable) {
            return $this->user;
        }

        if ($this->attemptRequest()) {
            return $this->user;
        }

        return null;
    }

    /**
     * Autenticación stateless mediante Bearer Token.
     */
    protected function attemptRequest(): bool
    {
        $token = $this->request->bearerToken();
        if (empty($token)) {
            return false;
        }

        try {

            app('auth')->shouldUse('jwt-fcctpauth');

            $user = cache()->remember(
                'auth_fcctp_user_' . $token,
                now()->addDay(),
                fn() => app(AuthFcctpProvider::class)->createUser($token)
            );

            $this->setUser($user);

            return true;

        } catch (\Throwable $th) {
            if (app()->environment('production')) {
                report($th);
                return false;
            }
            throw $th;
        }
    }

    /**
     * =========================================
     * Métodos requeridos por StatefulGuard
     * Como el guard es STATELESS, son no-op.
     * =========================================
     */

    public function attempt(array $credentials = [], $remember = false)
    {
        return false;
    }

    public function login(Authenticatable $user, $remember = false)
    {
        // JWT no usa login persistente.
    }

    public function loginUsingId($id, $remember = false)
    {
        return false;
    }

    public function once(array $credentials = [])
    {
        return false;
    }

    public function onceUsingId($id)
    {
        return false;
    }

    public function logout()
    {
        // Logout no aplica para JWT stateless.
    }

    public function getLastAttempted()
    {
        return null;
    }

    public function viaRemember()
    {
        return false;
    }

    /**
     * Requerido por Guard.
     */
    public function validate(array $credentials = [])
    {
        return false;
    }
}
