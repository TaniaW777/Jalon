<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('entreprise');
            $table->string('poste');
            $table->string('type', 20)->default('stage');
            $table->string('lien', 2048)->nullable();
            $table->date('date_envoi');
            $table->string('statut', 20)->default('envoyee');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'date_envoi']);
            $table->index(['user_id', 'statut']);
            $table->index(['user_id', 'type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
