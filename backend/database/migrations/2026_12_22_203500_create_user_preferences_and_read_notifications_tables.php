<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_preferences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('follow_up_days')->default(7);
            $table->boolean('alert_follow_up')->default(true);
            $table->boolean('alert_interview')->default(true);
            $table->string('density', 20)->default('comfortable');
            $table->boolean('card_glow')->default(true);
            $table->timestamps();
        });

        Schema::create('read_notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('notification_key', 100);
            $table->timestamp('read_at')->useCurrent();

            $table->unique(['user_id', 'notification_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('read_notifications');
        Schema::dropIfExists('user_preferences');
    }
};
