<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasRoles;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'provider',
        'provider_id',
        'provider_access_token',
        'email_verified_at',
        'first_name',
        'last_name',
        'email',
        'password',
        'num_mat',
        'cod_alu',
        'identity'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = [
        'is_admin',
        'is_alumno'
    ];

    protected $guard_name = ['web', 'jwt-fcctpauth'];


    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function removeAllRoles()
    {
        $this->roles()->detach();
    }

    protected function MCliente(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) =>
            isset($attributes['num_mat']) ? MCliente::where('nummat', $attributes['num_mat'])->first() : null
        );
    }

    protected function isAdmin(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) => $this->hasRole('admin')
        );
    }

    protected function isAlumno(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) => $this->hasRole('alumno')
        );
    }
}
