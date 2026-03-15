@php
    // Asumiendo que el componente recibe una instancia de Solicitud como prop.
    /** @var \App\Models\Solicitud $solicitud */
    // Además, necesitas pasar el mensaje de observación/instrucción.
    /** @var string $mensajeObservacion La descripción del motivo/instrucción. */
@endphp

<x-mail-layout title="¡Solicitud Observada!">

    <x-slot name="header">
        Estimado(a) {{ $solicitud->m_cliente->alumno ?? 'Estudiante' }}:
    </x-slot>

    <p class="parrafo">
        Le informamos que su solicitud para el beneficio de
        <b>{{ $solicitud->tBeneficioBeca->desc_beca }}</b>
        <b>(ID {{ $solicitud->id }})</b> ha sido <b>OBSERVADA</b>.
    </p>

    <p class="parrafo">
        Esto significa que se requiere una acción o corrección de su parte para que el proceso de evaluación pueda
        continuar. A continuación, el mensaje de parte del equipo de evaluación con los motivos y/o los pasos a seguir:
    </p>

    <table class="border" width="100%" border="0" cellpadding="5" cellspacing="0"
        style="margin-top: 15px; margin-bottom: 25px; border-collapse: collapse; text-align: left;">
        <tr>
            {{-- Color ajustado a un azul suave (#ecf9ff) para 'Observada' --}}
            <td width="30%"
                style="font-size: 14px; font-weight: bold; background-color: #ecf9ff; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Estado Actual:</td>
            <td width="70%" style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                <b>OBSERVADA</b> (Pendiente de Corrección)
            </td>
        </tr>
        <tr>
            <td
                style="font-size: 14px; font-weight: bold; background-color: #ecf9ff; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Mensaje de Evaluación:</td>
            <td style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                {{ $mensajeObservacion }}
            </td>
        </tr>
    </table>

    <p class="parrafo">
        Su solicitud se encuentra actualmente en estado:
    </p>
    {{-- Color ajustado a un naranja más intenso (#29b6f6) para la etiqueta que sugiere observación --}}
    <div class="etiqueta" style="margin: 10px 0; background: #29b6f6; color: #ffffff; font-weight: bold;">OBSERVADA
    </div>

    <p class="parrafo" style="margin-top: 20px;">
        Es fundamental que ingrese a su portal lo antes posible para revisar los detalles, adjuntar o corregir la
        información/documentación requerida según las instrucciones para que su solicitud pueda ser reevaluada.
        Recuerde que existe un plazo límite para realizar las correcciones.
    </p>

    <x-slot name="footer">
        <p class="parrafo" style="margin-top: 30px; font-style: italic;">
            Atentamente, <br>
            Oficina de Bienestar Universitario (OBU)
        </p>
    </x-slot>
</x-mail-layout>