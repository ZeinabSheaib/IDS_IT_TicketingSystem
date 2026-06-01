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
    Schema::create('activity_logs', function (Blueprint $table) {
        $table->id();

        $table->foreignId('UserId')
              ->nullable()
              ->constrained('users');

        $table->string('Action')->nullable();

        $table->string('Module')->nullable();

        $table->string('IpAddress')->nullable();

        $table->timestamps();
    });
}
};
