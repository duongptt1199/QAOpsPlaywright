const { test, expect } = require('@playwright/test')

var userid;// biến toàn cục -> sử dụng để khai báo cho  method POST khi khai báo 1 biến sẽ được reuse lại ở method khác


test("Get pet status", async ({ request }) => {
    const response = await request.get('https://petstore.swagger.io/v2/user/Sunny01')
    console.log(await response.json())
    expect(response.status()).toBe(200)
})


test.only("Add new user", async ({ request }) => {
    const response = await request.post('https://petstore.swagger.io/v2/user/createWithList',
        {
            data: {
                "id": 1,
                "username": "Sunny01",
                "firstName": "Sunny",
                "lastName": "test",
                "email": "test1@yopmail.com",
                "password": "Test123@",
                "phone": "string",
                "userStatus": 0
            },
            headers: {
                "accept": "application/json",
                "Content-Type": "application/json"
            }
        }
    );
    console.log(await response.json())
    expect(response.status()).toBe(200)

    var res = await response.json()//lưu trữ vào biến userid được khai báo ở trên đầu-> để có thể reuse lại ở các method khác (ví dụ như PUT/PATCH/DELETE)
    userid = res.username
})

test("Update existing pet", async ({ request }) => {
    const response = await request.put('https://petstore.swagger.io/v2/user/' + userid,//userid đã khai báo ở method POST 
        {
            data: {
                "id": 1,
                "username": "Sunny001",
                "firstName": "Sunny",
                "lastName": "test",
                "email": "test1@yopmail.com",
                "password": "Test123@",
                "phone": "string",
                "userStatus": 0
            },
            headers: {
                "accept": "application/json",
                "Content-Type": "application/json"
            }
        }
    );
    console.log(await response.json())
    expect(response.status()).toBe(200)

})


test("Delete a pet", async ({ request }) => {
   const response = await request.delete('https://petstore.swagger.io/v2/user/' + userid,
        {
            headers: {
                "accept": "application/json"
            }
        }
    )
    console.log(await response.json())
    expect(response.status()).toBe(200)
})