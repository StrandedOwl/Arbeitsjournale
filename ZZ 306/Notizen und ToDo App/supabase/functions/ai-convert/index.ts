import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, content, todos } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log(`AI Convert request: type=${type}`);

    if (type === 'note-to-todos') {
      // Convert note content to ToDos using tool calling
      const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${LOVABLE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.5-flash',
          messages: [
            {
              role: 'system',
              content: `Du bist ein Assistent, der Notizen analysiert und konkrete, umsetzbare Aufgaben daraus extrahiert. 
Extrahiere NUR klare Aufgaben, die als ToDo-Items geeignet sind.
Formuliere jede Aufgabe kurz und prägnant (max. 50 Zeichen wenn möglich).
Wenn keine klaren Aufgaben erkennbar sind, gib eine leere Liste zurück.`
            },
            {
              role: 'user',
              content: `Extrahiere alle Aufgaben aus dieser Notiz:\n\n${content}`
            }
          ],
          tools: [
            {
              type: 'function',
              function: {
                name: 'extract_todos',
                description: 'Extrahiert Aufgaben aus einer Notiz',
                parameters: {
                  type: 'object',
                  properties: {
                    todos: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          title: { type: 'string', description: 'Kurzer Titel der Aufgabe' }
                        },
                        required: ['title'],
                        additionalProperties: false
                      }
                    }
                  },
                  required: ['todos'],
                  additionalProperties: false
                }
              }
            }
          ],
          tool_choice: { type: 'function', function: { name: 'extract_todos' } }
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('AI Gateway error:', response.status, errorText);
        
        if (response.status === 429) {
          return new Response(JSON.stringify({ error: 'Rate limit erreicht. Bitte versuche es später erneut.' }), {
            status: 429,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        if (response.status === 402) {
          return new Response(JSON.stringify({ error: 'KI-Credits aufgebraucht. Bitte füge Credits hinzu.' }), {
            status: 402,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        
        throw new Error(`AI Gateway error: ${response.status}`);
      }

      const data = await response.json();
      console.log('AI Response:', JSON.stringify(data));
      
      const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
      if (toolCall?.function?.arguments) {
        const parsed = JSON.parse(toolCall.function.arguments);
        return new Response(JSON.stringify({ todos: parsed.todos || [] }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ todos: [] }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });

    } else if (type === 'todos-to-note') {
      // Convert ToDos to a note
      const todoList = todos.map((t: { title: string }) => `- ${t.title}`).join('\n');
      
      const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${LOVABLE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.5-flash',
          messages: [
            {
              role: 'system',
              content: `Du bist ein Assistent, der ToDo-Listen in übersichtliche Notizen umwandelt.
Erstelle eine gut strukturierte Notiz mit einem passenden Titel.
Die Notiz sollte die Aufgaben in einen sinnvollen Kontext setzen und als Zusammenfassung dienen.`
            },
            {
              role: 'user',
              content: `Wandle diese ToDo-Liste in eine strukturierte Notiz um:\n\n${todoList}`
            }
          ],
          tools: [
            {
              type: 'function',
              function: {
                name: 'create_note',
                description: 'Erstellt eine Notiz aus ToDos',
                parameters: {
                  type: 'object',
                  properties: {
                    title: { type: 'string', description: 'Titel der Notiz' },
                    content: { type: 'string', description: 'Inhalt der Notiz' }
                  },
                  required: ['title', 'content'],
                  additionalProperties: false
                }
              }
            }
          ],
          tool_choice: { type: 'function', function: { name: 'create_note' } }
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('AI Gateway error:', response.status, errorText);
        
        if (response.status === 429) {
          return new Response(JSON.stringify({ error: 'Rate limit erreicht. Bitte versuche es später erneut.' }), {
            status: 429,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        if (response.status === 402) {
          return new Response(JSON.stringify({ error: 'KI-Credits aufgebraucht. Bitte füge Credits hinzu.' }), {
            status: 402,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        
        throw new Error(`AI Gateway error: ${response.status}`);
      }

      const data = await response.json();
      console.log('AI Response:', JSON.stringify(data));
      
      const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
      if (toolCall?.function?.arguments) {
        const parsed = JSON.parse(toolCall.function.arguments);
        return new Response(JSON.stringify({ 
          title: parsed.title || 'Notiz aus ToDos',
          content: parsed.content || ''
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ 
        title: 'Notiz aus ToDos',
        content: todoList 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid type parameter' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in ai-convert function:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
