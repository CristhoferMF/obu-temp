<?php

use FcctpUsmp\AuthFcctpProvider\Config\AuthUserValidator;
use FcctpUsmp\AuthFcctpProvider\Config\LocalRoleVerificator;
use FcctpUsmp\AuthFcctpProvider\Config\RoleAssigner;

return [

    /*
    |--------------------------------------------------------------------------
    | Provider Name
    |--------------------------------------------------------------------------
    |
    | Nombre único del proveedor de autenticación.
    |
    */
    'provider_name' => env('AUTH_FCCTP_PROVIDER_NAME', 'auth_fcctp'),

    /*
    |--------------------------------------------------------------------------
    | Endpoints
    |--------------------------------------------------------------------------
    |
    | URLs para validar credenciales y obtener roles del usuario.
    |
    */
    'validate_endpoint' => env('AUTH_FCCTP_VALIDATE_ENDPOINT', 'https://fcctpauth.usmp.edu.pe/api/v1/auth/validate'),
    'roles_endpoint' => env('AUTH_FCCTP_ROLES_ENDPOINT', 'https://fcctpauth.usmp.edu.pe/api/v1/user/roles'),

    /*
    |--------------------------------------------------------------------------
    | Application URLs
    |--------------------------------------------------------------------------
    |
    | URLs base de la aplicación y de la API remota.
    |
    */
    'app_url' => env('AUTH_FCCTP_APP_URL', 'https://fcctpauth.usmp.edu.pe'),
    'api_url' => env('AUTH_FCCTP_API_URL', 'https://fcctpauth.usmp.edu.pe/api/v1'),

    /*
    |--------------------------------------------------------------------------
    | User Model
    |--------------------------------------------------------------------------
    |
    | Modelo que representa a los usuarios en tu aplicación.
    |
    */
    'user_model' => App\Models\User::class,

    /*
    |--------------------------------------------------------------------------
    | User Equivalent Attributes
    |--------------------------------------------------------------------------
    |
    | Cuando los atributos del modelo local difieren de los atributos
    | que provee el servicio remoto, se puede mapear aquí.
    |
    */
    'user_equivalent_attributes' => [
        // 'first_name' => 'first_name',
        // 'last_name'  => 'last_name',
    ],

    /*
    |--------------------------------------------------------------------------
    | Handlers
    |--------------------------------------------------------------------------
    |
    | Clases responsables de verificar roles, validar usuarios y asignar roles.
    |
    */
    'local_role_verificator' => LocalRoleVerificator::class,
    'auth_user_validator' => AuthUserValidator::class,
    'role_assigner' => RoleAssigner::class,

    /*
    |--------------------------------------------------------------------------
    | Callbacks & Redirects
    |--------------------------------------------------------------------------
    |
    | Rutas usadas después de iniciar sesión, en caso de error, y la URL de
    | callback desde el proveedor.
    |
    */
    'callback_url' => 'auth/provider/fcctpauth/callback',
    'redirect_to_after_login' => '/dashboard',
    'redirect_to_on_error_happens' => 'auth/provider/fcctpauth/error',

    /*
    |--------------------------------------------------------------------------
    | Roles Mapping
    |--------------------------------------------------------------------------
    |
    | Relación entre roles remotos y roles locales.
    |
    */
    'roles' => [
        [
            'rol' => 'admin',
            'remote_rol' => 'obu_jefatura',
        ],
        [
            'rol' => 'admin',
            'remote_rol' => 'obu_admin_oti'
        ],
        [
            'rol' => 'act_extra',
            'remote_rol' => 'obu_act_extra'
        ],
        [
            'rol' => 'alumno',
            'remote_rol' => 'webfcctp_alumno'
        ]
    ],

    /*
    |--------------------------------------------------------------------------
    | Callback Controller
    |--------------------------------------------------------------------------
    |
    | Si deseas que el paquete exponga un controlador para manejar el callback.
    |
    */
    'enable_callback_controller' => true,

];
