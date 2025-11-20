import express from 'express';

const app = express();

app.use(express.json());

let users = [
    {id: 1, name: 'Akbar Raza'},
    {id: 2, name: 'Hamza'}
]

app.get('/',  (req, res)=>{
    res.send(users)
})

app.post('/', (req, res)=>{
    const newUser = {
       id : users.length +1,
       ...req.body
    }

    users.push(newUser);

    res.send({
        message: 'User Added',
        data: newUser
    })

})

app.delete('/:id', (req, res)=>{
    const userID =  Number(req.params.id)
    users =  users.filter(u => u.id !== userID);
    res.send({
        message: 'User Deleted!',
        users
    })
})

app.put("/:id", (req, res) => {
    const userId = Number(req.params.id);

    users = users.map(u =>
        u.id === userId ? { ...u, ...req.body } : u
    );

    res.send({
        message: "User updated!",
        users
    });
});

app.listen(3000, ()=>console.log('server running on Port 3000'))