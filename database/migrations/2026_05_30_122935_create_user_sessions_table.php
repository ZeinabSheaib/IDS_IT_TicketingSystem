<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::create('user_sessions', function (Blueprint $table) {
        $table->id();

        $table->foreignId('UserId')->constrained('users');

        $table->text('JwtToken');

        $table->string('IpAddress')->nullable();

        $table->text('UserAgent')->nullable();

        $table->boolean('IsActive')->default(true);

        $table->dateTime('ExpiresAt')->nullable();

        $table->timestamps();
    });
}
};
