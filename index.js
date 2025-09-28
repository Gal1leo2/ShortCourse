require('dotenv').config();
const express = require('express')
const { createClient } = require('@supabase/supabase-js')
const app = express()
const port = 3000

app.use(express.json())

const DB_URL = process.env.DB_URL;
const SERVICE_KEY = process.env.SERVICE_KEY;
const supabase = createClient(DB_URL, SERVICE_KEY);


app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/rooms', async (req, res) => {
    const { data, error } = await supabase.from('Rooms').select('*');
    // if (error) return res.status(500).json({error: error.message});
    res.json(data)
})

app.get('/rooms/:id', async (req, res) => {
    const id = req.params.id;
    const { data, error } = await supabase.from('Rooms').select('*').eq('id', id).single();
    if (error) return res.status(500).json({ error: error.message });
    res.json(data)
})

app.post('/rooms', async (req, res) => {
    const body = req.body;
    const { data, error } = await supabase.from('Rooms').insert([body]);
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json(data[0])
})

app.put('/rooms/:id',async(req,res)=>{
    const id = req.params.id;
    const body = req.body;
    const { data, error } = await supabase.from('Rooms').update(body).eq('id',id);
    console.error(error)
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json(data[0])
})

app.delete('/rooms/:id',async(req,res)=>{
    const id = req.params.id;
    const { data, error } = await supabase.from('Rooms').delete().eq('id',id);
    console.error(error);
    if (error) return res.status(500).json({ error: error.message });
    res.json([data[0]]);
})

app.listen(port, () => {
    console.log("RUN on port ${port}")
})

