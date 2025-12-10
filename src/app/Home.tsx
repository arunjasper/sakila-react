
function Home() {

    return (
        <>
            <div className="layout">
                <h1>Welcome to Sakila Sample Web Application</h1>
                <h1>Movie Rental Store</h1>
                <div className="box-shadow p-1">
                    <img src="home.png" alt="Cinema world" className="home-image" />
                    <p className='home'>
                        The <strong>Sakila Database </strong>is a widely-used, open-source sample database that models a DVD rental
                        store, created by MySQL for demonstrating database features like views, stored procedures, and triggers. It
                        contains tables for films, actors, customers, payments, inventory, and stores, making it excellent for
                        practicing SQL queries, data analysis, and learning complex database operations with rich data and a
                        realistic schema.
                    </p>
                    <strong>Single-page application development</strong>
                    <p className='home'>
                        This web page is developed using Angular 21.0.0. Angular is known as a perfect solution for building dynamic
                        single-page apps. These are the applications that don't need to load new pages to show any information.
                        Instead,
                        they present loads of dynamic data and views on a single page.
                    </p>

                    <strong>What is the purpose of SQLite?</strong>
                    <p className='home'>
                        SQLite differs from traditional relational databases in that it is serverless, meaning it operates entirely
                        within
                        the application that uses it. It stores all data, including tables, indexes, and metadata, in a single file,
                        eliminating the need for complex configurations.
                    </p>
                </div>
            </div>
        </>
    )
}

export default Home