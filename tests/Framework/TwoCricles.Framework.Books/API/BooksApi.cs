using Microsoft.Playwright;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using TwoCircles.Framework.PlayWright.API;
using TwoCricles.Framework.Books.Models;

namespace TwoCricles.Framework.Books.API
{
    public class BooksApi
    {
        private readonly IAPIRequestContext Request;

        public BooksApi(IAPIRequestContext request)
        {
            Request = request;
        }

        public async Task<List<Book>> GetBooksAsync()
        {
            var response = await Request.GetAsync("/api/books");
            return await response.JsonAsync<List<Book>>();
        }

        public async Task<Book> GetBookByIdAsync(int id)
        {
            var response = await Request.GetAsync($"/api/books/{id}");
            return await response.JsonAsync<Book>();
        }

        public async Task<IAPIResponse> GetBooksResponseAsync(string url)
        {
            return await Request.GetAsync(url);
        }

        public async Task<Book> CreateBookAsync(Book bookdata)
        {
            var response = await Request.PostAsync("/api/books", new() { DataObject = bookdata });
            return await response.JsonAsync<Book>();
        }

        public async Task<IAPIResponse> CreateBookResponseAsync(Book bookdata)
        {
            return await Request.PostAsync("/api/books", new() { DataObject = bookdata });
        }
    }
}
