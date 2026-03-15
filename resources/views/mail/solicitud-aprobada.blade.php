@php
    // Asumiendo que el componente recibe una instancia de Solicitud como prop.
    /** @var \App\Models\Solicitud $solicitud */
    // Además, necesitas pasar el mensaje de aprobación.
    /** @var string $mensajeAprobacion La descripción del mensaje de felicitación/instrucción. */
@endphp

<x-mail-layout title="¡Solicitud Aprobada!">

    <x-slot name="header">
        Estimado(a) {{ $solicitud->m_cliente->alumno ?? 'Estudiante' }}:
    </x-slot>

    <p class="parrafo">
        ¡Nos complace informarle que su solicitud para el beneficio de
        <b>{{ $solicitud->tBeneficioBeca->desc_beca }}</b>
        <b>(ID {{ $solicitud->id }})</b> ha sido <b>APROBADA</b>!
    </p>

    <p class="parrafo">
        A continuación, el mensaje de confirmación de parte del equipo de evaluación:
    </p>

    <table class="border" width="100%" border="0" cellpadding="5" cellspacing="0"
        style="margin-top: 15px; margin-bottom: 25px; border-collapse: collapse; text-align: left;">
        <tr>
            <td width="30%"
                style="font-size: 14px; font-weight: bold; background-color: #e6f7e9; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Estado Actual:</td>
            {{-- Usando <b>APROBADA</b> como se solicitó --}}
            <td width="70%" style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                <b>APROBADA</b>
            </td>
        </tr>
        <tr>
            <td
                style="font-size: 14px; font-weight: bold; background-color: #e6f7e9; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Mensaje de Confirmación:</td>
            <td style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                {{ $mensajeAprobacion }}
            </td>
        </tr>
    </table>

    <p class="parrafo">
        Su solicitud se encuentra actualmente en estado:
    </p>
    {{-- Color ajustado a un verde para la etiqueta que sugiere éxito/aprobación --}}
    <div class="etiqueta" style="margin: 10px 0; background: #4caf50; color: #ffffff; font-weight: bold;">APROBADO
    </div>

    <p class="parrafo" style="margin-top: 20px;">
        Puede ingresar a su portal para revisar los detalles completos.
    </p>

    <x-slot name="footer">
        <p class="parrafo" style="margin-top: 30px; font-style: italic;">
            Gracias por su confianza, <br>
            Oficina de Bienestar Universitario (OBU)
        </p>
    </x-slot>
</x-mail-layout>