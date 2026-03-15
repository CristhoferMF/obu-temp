<x-mail-layout
    title="¡Bienvenido a la USMP!"
    description="Tu bienestar es nuestra prioridad. Ayúdanos a conocerte mejor para ofrecerte el apoyo que mereces...">

    <x-slot name="header">
        Estimado(a) {{ $mcliente->alumno ?? 'Estudiante' }}:
    </x-slot>

    <p>Para completar tu ficha, por favor llena la encuesta haciendo clic en el siguiente enlace:</p>

    <p style="text-align: center;">
        <a href="{{ $completeUrl }}" style="background-color: #bd1c15; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
            Completar Ficha de Ingresante
        </a>
    </p>

    <p>Si el botón no funciona, puedes copiar y pegar este enlace en tu navegador:</p>
    <p>{{ $completeUrl }}</p>

    <p>Gracias por tu participación.</p>

</x-mail-layout>
