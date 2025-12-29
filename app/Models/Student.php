<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'code_apogee',
        'nom',
        'prenom',
        'telephone',
        'email',
        'photo_path',
    ];

    protected static function booted()
    {
        static::creating(function ($student) {
            if (empty($student->code_apogee)) {
                $student->code_apogee = 'ENSA-' . date('Y') . '-' . strtoupper(bin2hex(random_bytes(2)));
            }
        });
    }

    /**
     * Get the photo URL.
     */
    public function getPhotoUrlAttribute()
    {
        return $this->photo_path
            ? asset('storage/' . $this->photo_path)
            : 'https://ui-avatars.com/api/?name=' . urlencode($this->nom . ' ' . $this->prenom) . '&color=7F9CF5&background=EBF4FF';
    }
}
