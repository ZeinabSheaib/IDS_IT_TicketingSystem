<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Tymon\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory;

    protected $table = 'users';

    protected $primaryKey = 'Id';

    public $timestamps = false;

    const CREATED_AT = 'CreatedAt';
    const UPDATED_AT = 'UpdatedAt';

    protected $fillable = [
        'FullName',
        'Email',
        'PasswordHash',
        'RoleId',
        'DepartmentId',
        'Status'
    ];

    protected $hidden = [
        'PasswordHash'
    ];

    public function getAuthPassword()
    {
        return $this->PasswordHash;
    }

    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
        return [];
    }
}