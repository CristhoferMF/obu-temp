<?php

namespace App\Http\Controllers;

use App\Models\Requisito;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class RequisitoController extends Controller
{
    public function download(Requisito $requisito)
    {
        return response()->download(
            file: Storage::path($requisito->file_path),
            name: $requisito->file_name,
            disposition: request('disposition', 'inline')
        );
    }

}
