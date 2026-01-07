import React from 'react'

export default function NavBar() {
    return (
        <div>
            <ul className='flex gap-5 items-center'>
                <li>
                    <a href="" className='text-[1.1rem] text-black-alpha-50'>Início</a>
                </li>
                <li>
                    <a href=""  className='text-[1.1rem] text-black-alpha-50'>Fornecedores</a>
                </li>
                <li>
                    <a href=""  className='text-[1.1rem] text-black-alpha-50'>Categorias</a>
                </li>
                <li>
                    <a href=""  className='text-[1.1rem] text-black-alpha-50'>Sobre</a>
                </li>
            </ul>
        </div>
    )
}
