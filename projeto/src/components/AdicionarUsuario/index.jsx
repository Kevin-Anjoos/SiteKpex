// projeto\src\components\AdicionarUsuario\index.jsx
import './style.css'
import { useState } from 'react'

function AdicionarUsuario() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')

    const [usuario, setUsuario] = useState([]);

    const handleAdicionarUsuario = (event) => {
        event.preventDefault();
        if (nome && email) {
            setUsuario([...usuario, { nome, email }]);
            setNome('');
            setEmail('');
        }
}

    return (
        <div className="central">
            <div className='Container'>
                <h2>Adicionar Usuário</h2>
                <form onSubmit={handleAdicionarUsuario}>
                    <input type="text"
                    placeholder='Nome'
                    value={nome}
                    onChange={(e)=> setNome(e.target.value)} 
                    />
                    <input type="email"
                    placeholder='E-mail'
                    value={email}
                    onChange={(e)=> setEmail(e.target.value)} 
                    />
                    <button type='submit'><div className='button'>Adicionar</div></button>
                    </form>
                    <hr />
                    <h3>Usuarios Adicionados</h3>
                    <ul>
                        {usuario.map((user, index) => (
                            <li key={index}>
                                {user.nome} - {user.email}
                                </li>
                        ))}
                        
                    </ul>
            </div>
        </div>
    
    )
}

export default AdicionarUsuario