// SQL Statements for sermons table.

// EACH "?"  - is a placeholder the mysql package fills in (protects against SQL injection)
// "AS" - snake_case renamed to camelCase names on database columns

export const sermonQueries = {

    // Get every sermon from newest date first,
    readSermons: `
        SELECT id AS sermonId, title, speaker, scripture,
            date_published AS datePublished, duration_minutes
            AS durationMinutes, video_url AS videoUrl, description
        FROM sermons
        ORDER BY date_published DESC
    `,
    // Get one sermon by its id
    readSermonById: `
        SELECT id AS sermonId, title, speaker, scripture, date_published AS datePublished, 
            duration_minutes AS durationMinutes, video_url AS videoUrl, description
        FROM sermons
        WHERE id = ?
    `,
    // Search title, speaker, or scripture for a partial match
    // Takes 3 values (the same search term, wrapped in % by the controller).
    searchSermons: `
        SELECT id AS sermonId, title, speaker, scripture,
            date_published AS datePublished, duration_minutes AS durationMinutes,
            video_url AS videoUrl, description
        FROM sermons
        WHERE title LIKE ? OR speaker LIKE ? OR scripture LIKE ?
        ORDER BY date_published DESC
    `,
    // Add a new sermon, id is left out because MySQL AI (Auto-Increments) 
    createSermon: `
        INSERT INTO sermons (title, speaker, scripture, date_published, duration_minutes, video_url, description)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    // Change every field of existing sermons. 
    // The last ? is where the id of the sermon is updated.
    updateSermon: `
        UPDATE sermons
        SET title = ?,
            speaker = ?, 
            scripture = ?, 
            date_published = ?, 
            duration_minutes = ?, 
            video_url = ?, 
            description = ?
        WHERE id = ?
    `,
    // Remove one sermon by its id
    deleteSermon: `
    DELETE FROM sermons
    WHERE id = ?
    `,
};