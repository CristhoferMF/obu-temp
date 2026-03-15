<x-mail-layout title="¡Te Has Inscrito!">
      <x-slot name="header">
        Estimado(a) {{ $actividad->m_cliente->alumno ?? 'Estudiante' }}:
    </x-slot>
     <p class="parrafo">
        ¡Felicidades! Has sido inscrito exitosamente en la actividad extra "{{ $mCursoActExt->desc_act }}".

     </p>
    <p class="parrafo">
        Día: {{ $mCursoActExt->fec_ini }} - {{  $mCursoActExt->fec_fin}}<br/>
        Hora: {{ $mCursoActExt->hor_ini }} - {{ $mCursoActExt->hor_fin  }}
    </p>
</x-mail-layout>
