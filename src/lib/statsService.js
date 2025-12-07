import { supabase } from './supabaseClient';

// Obtener o crear estadísticas del usuario
export async function getUserStats(userId) {
  try {
    let { data, error } = await supabase
      .from('user_stats')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code === 'PGRST116') {
      // No existe, crear registro
      const { data: newStats, error: insertError } = await supabase
        .from('user_stats')
        .insert([{ user_id: userId }])
        .select()
        .single();

      if (insertError) throw insertError;
      return newStats;
    }

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting user stats:', error);
    return null;
  }
}

// Registrar hábito completado
export async function logHabitCompletion(userId, habitId) {
  try {
    // Insertar en historial
    const { error } = await supabase
      .from('habits_history')
      .insert([{
        user_id: userId,
        habit_id: habitId,
        date: new Date().toISOString().split('T')[0]
      }]);

    if (error) throw error;

    // Actualizar estadísticas
    await updateUserStats(userId);
    
    return true;
  } catch (error) {
    console.error('Error logging habit:', error);
    return false;
  }
}

// Obtener hábitos completados hoy
export async function getTodayCompletedHabits(userId) {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    const { data, error } = await supabase
      .from('habits_history')
      .select('habit_id')
      .eq('user_id', userId)
      .eq('date', today);

    if (error) throw error;
    return data.map(h => h.habit_id);
  } catch (error) {
    console.error('Error getting today habits:', error);
    return [];
  }
}

// Calcular y actualizar estadísticas del usuario
async function updateUserStats(userId) {
  try {
    // Obtener total de hábitos
    const { count: totalHabits } = await supabase
      .from('habits_history')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    // Calcular racha
    const streak = await calculateStreak(userId);

    // Actualizar
    const { error } = await supabase
      .from('user_stats')
      .update({
        total_habits_completed: totalHabits || 0,
        current_streak: streak.current,
        longest_streak: Math.max(streak.current, streak.longest),
        last_activity_date: new Date().toISOString().split('T')[0]
      })
      .eq('user_id', userId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating user stats:', error);
  }
}

// Calcular racha de días consecutivos
async function calculateStreak(userId) {
  try {
    const { data, error } = await supabase
      .from('habits_history')
      .select('date')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return { current: 0, longest: 0 };

    // Obtener fechas únicas
    const uniqueDates = [...new Set(data.map(d => d.date))].sort().reverse();
    
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < uniqueDates.length; i++) {
      const date = new Date(uniqueDates[i]);
      date.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      expectedDate.setHours(0, 0, 0, 0);

      if (date.getTime() === expectedDate.getTime()) {
        tempStreak++;
        if (i === 0 || currentStreak > 0) {
          currentStreak = tempStreak;
        }
      } else {
        break;
      }
      
      longestStreak = Math.max(longestStreak, tempStreak);
    }

    return { current: currentStreak, longest: longestStreak };
  } catch (error) {
    console.error('Error calculating streak:', error);
    return { current: 0, longest: 0 };
  }
}

// Registrar tiempo de pantalla
export async function logScreenTime(userId, data) {
  try {
    const { error } = await supabase
      .from('screen_time_logs')
      .insert([{
        user_id: userId,
        hours: data.hours,
        sleep_hours: data.sleepHours,
        age: data.age,
        device_type: data.deviceType,
        score: data.score,
        date: new Date().toISOString().split('T')[0]
      }]);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error logging screen time:', error);
    return false;
  }
}

// Obtener registros de tiempo de pantalla de la semana
export async function getWeeklyScreenTime(userId) {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data, error } = await supabase
      .from('screen_time_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('date', sevenDaysAgo.toISOString().split('T')[0])
      .order('date', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error getting weekly screen time:', error);
    return [];
  }
}

// Desbloquear logro
export async function unlockAchievement(userId, achievementId) {
  try {
    const { error } = await supabase
      .from('achievements')
      .insert([{
        user_id: userId,
        achievement_id: achievementId
      }]);

    if (error && error.code !== '23505') throw error; // Ignorar duplicados
    return true;
  } catch (error) {
    console.error('Error unlocking achievement:', error);
    return false;
  }
}

// Obtener logros desbloqueados
export async function getUserAchievements(userId) {
  try {
    const { data, error } = await supabase
      .from('achievements')
      .select('achievement_id, unlocked_at')
      .eq('user_id', userId);

    if (error) throw error;
    return data?.map(a => a.achievement_id) || [];
  } catch (error) {
    console.error('Error getting achievements:', error);
    return [];
  }
}